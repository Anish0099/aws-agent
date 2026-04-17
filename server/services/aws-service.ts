import { EC2Client, DescribeInstancesCommand } from '@aws-sdk/client-ec2';
import { S3Client, ListBucketsCommand } from '@aws-sdk/client-s3';
import { LambdaClient, ListFunctionsCommand, GetFunctionCommand } from '@aws-sdk/client-lambda';
import { RDSClient, DescribeDBInstancesCommand } from '@aws-sdk/client-rds';
import { ECSClient, ListClustersCommand, DescribeClustersCommand, ListServicesCommand, DescribeServicesCommand } from '@aws-sdk/client-ecs';

const region = process.env.AWS_REGION || 'us-east-1';

const ec2 = new EC2Client({ region });
const s3 = new S3Client({ region });
const lambda = new LambdaClient({ region });
const rds = new RDSClient({ region });
const ecs = new ECSClient({ region });

export interface EC2Instance {
  instanceId: string;
  name: string;
  state: string;
  type: string;
  publicIp: string | null;
  privateIp: string | null;
  launchTime: string | null;
  az: string;
  platform: string;
}

export interface S3Bucket {
  name: string;
  creationDate: string | null;
  region: string;
}

export interface LambdaFunction {
  name: string;
  runtime: string;
  memory: number;
  timeout: number;
  lastModified: string;
  codeSize: number;
  handler: string;
  state: string;
}

export interface RDSInstance {
  identifier: string;
  engine: string;
  engineVersion: string;
  status: string;
  instanceClass: string;
  az: string;
  multiAZ: boolean;
  storage: number;
  endpoint: string | null;
}

export interface ECSCluster {
  name: string;
  arn: string;
  status: string;
  runningTasks: number;
  pendingTasks: number;
  activeServices: number;
  registeredContainerInstances: number;
  services: ECSService[];
}

export interface ECSService {
  name: string;
  status: string;
  desiredCount: number;
  runningCount: number;
  pendingCount: number;
  launchType: string;
  taskDefinition: string;
}

export async function getEC2Instances(): Promise<EC2Instance[]> {
  try {
    const response = await ec2.send(new DescribeInstancesCommand({}));
    const instances: EC2Instance[] = [];
    for (const reservation of response.Reservations || []) {
      for (const inst of reservation.Instances || []) {
        const nameTag = inst.Tags?.find(t => t.Key === 'Name');
        instances.push({
          instanceId: inst.InstanceId || '',
          name: nameTag?.Value || 'Unnamed',
          state: inst.State?.Name || 'unknown',
          type: inst.InstanceType || '',
          publicIp: inst.PublicIpAddress || null,
          privateIp: inst.PrivateIpAddress || null,
          launchTime: inst.LaunchTime?.toISOString() || null,
          az: inst.Placement?.AvailabilityZone || '',
          platform: inst.PlatformDetails || 'Linux/UNIX',
        });
      }
    }
    return instances;
  } catch (err: any) {
    console.error('EC2 error:', err.message);
    return [];
  }
}

export async function getS3Buckets(): Promise<S3Bucket[]> {
  try {
    const response = await s3.send(new ListBucketsCommand({}));
    return (response.Buckets || []).map(b => ({
      name: b.Name || '',
      creationDate: b.CreationDate?.toISOString() || null,
      region: region,
    }));
  } catch (err: any) {
    console.error('S3 error:', err.message);
    return [];
  }
}

export async function getLambdaFunctions(): Promise<LambdaFunction[]> {
  try {
    const response = await lambda.send(new ListFunctionsCommand({}));
    return (response.Functions || []).map(f => ({
      name: f.FunctionName || '',
      runtime: f.Runtime || 'N/A',
      memory: f.MemorySize || 0,
      timeout: f.Timeout || 0,
      lastModified: f.LastModified || '',
      codeSize: f.CodeSize || 0,
      handler: f.Handler || '',
      state: f.State || 'Active',
    }));
  } catch (err: any) {
    console.error('Lambda error:', err.message);
    return [];
  }
}

export async function getRDSInstances(): Promise<RDSInstance[]> {
  try {
    const response = await rds.send(new DescribeDBInstancesCommand({}));
    return (response.DBInstances || []).map(db => ({
      identifier: db.DBInstanceIdentifier || '',
      engine: db.Engine || '',
      engineVersion: db.EngineVersion || '',
      status: db.DBInstanceStatus || '',
      instanceClass: db.DBInstanceClass || '',
      az: db.AvailabilityZone || '',
      multiAZ: db.MultiAZ || false,
      storage: db.AllocatedStorage || 0,
      endpoint: db.Endpoint?.Address || null,
    }));
  } catch (err: any) {
    console.error('RDS error:', err.message);
    return [];
  }
}

export async function getECSClusters(): Promise<ECSCluster[]> {
  try {
    const listRes = await ecs.send(new ListClustersCommand({}));
    const arns = listRes.clusterArns || [];
    if (arns.length === 0) return [];

    const descRes = await ecs.send(new DescribeClustersCommand({ clusters: arns }));
    const clusters: ECSCluster[] = [];

    for (const c of descRes.clusters || []) {
      let services: ECSService[] = [];
      try {
        const svcList = await ecs.send(new ListServicesCommand({ cluster: c.clusterArn }));
        if (svcList.serviceArns && svcList.serviceArns.length > 0) {
          const svcDesc = await ecs.send(new DescribeServicesCommand({
            cluster: c.clusterArn,
            services: svcList.serviceArns,
          }));
          services = (svcDesc.services || []).map(s => ({
            name: s.serviceName || '',
            status: s.status || '',
            desiredCount: s.desiredCount || 0,
            runningCount: s.runningCount || 0,
            pendingCount: s.pendingCount || 0,
            launchType: s.launchType || 'EC2',
            taskDefinition: s.taskDefinition?.split('/').pop() || '',
          }));
        }
      } catch (e) {
        // skip service listing errors
      }

      clusters.push({
        name: c.clusterName || '',
        arn: c.clusterArn || '',
        status: c.status || '',
        runningTasks: c.runningTasksCount || 0,
        pendingTasks: c.pendingTasksCount || 0,
        activeServices: c.activeServicesCount || 0,
        registeredContainerInstances: c.registeredContainerInstancesCount || 0,
        services,
      });
    }
    return clusters;
  } catch (err: any) {
    console.error('ECS error:', err.message);
    return [];
  }
}

export async function getOverview() {
  const [ec2Instances, s3Buckets, lambdaFunctions, rdsInstances, ecsClusters] = await Promise.all([
    getEC2Instances(),
    getS3Buckets(),
    getLambdaFunctions(),
    getRDSInstances(),
    getECSClusters(),
  ]);

  return {
    ec2: {
      total: ec2Instances.length,
      running: ec2Instances.filter(i => i.state === 'running').length,
      stopped: ec2Instances.filter(i => i.state === 'stopped').length,
    },
    s3: {
      total: s3Buckets.length,
    },
    lambda: {
      total: lambdaFunctions.length,
      active: lambdaFunctions.filter(f => f.state === 'Active').length,
    },
    rds: {
      total: rdsInstances.length,
      available: rdsInstances.filter(r => r.status === 'available').length,
    },
    ecs: {
      clusters: ecsClusters.length,
      totalServices: ecsClusters.reduce((sum, c) => sum + c.activeServices, 0),
      totalRunningTasks: ecsClusters.reduce((sum, c) => sum + c.runningTasks, 0),
    },
    region,
    timestamp: new Date().toISOString(),
  };
}

export type RemoteConfigConfiguration = {
  projectId: string;
};

export class RemoteConfigConfigurationFactory {
  static createConfig(): RemoteConfigConfiguration {
    return {
      projectId: process.env.PROJECT_ID ?? ''
    };
  }
}

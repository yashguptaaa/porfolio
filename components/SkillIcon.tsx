"use client";

import type { ComponentType, SVGProps } from "react";
import { DiAws, DiJava } from "react-icons/di";
import {
  Activity,
  Boxes,
  Cable,
  Code2,
  Database,
  FileSearch,
  GitBranch,
  HardDrive,
  Inbox,
  Layers,
  Radio,
  Zap,
} from "lucide-react";
import {
  SiArgo,
  SiDocker,
  SiExpress,
  SiGit,
  SiGo,
  SiJavascript,
  SiJenkins,
  SiKubernetes,
  SiMongodb,
  SiMysql,
  SiNewrelic,
  SiNodedotjs,
  SiOpenapiinitiative,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiRabbitmq,
  SiRedis,
  SiSequelize,
  SiSonarqubecloud,
  SiSpringboot,
  SiTypescript,
} from "react-icons/si";
import type { SkillIconKey } from "@/data/resume";

type SvgComp = ComponentType<SVGProps<SVGSVGElement>>;

const ICON_MAP: Record<string, SvgComp> = {
  java: DiJava as SvgComp,
  typescript: SiTypescript as SvgComp,
  javascript: SiJavascript as SvgComp,
  go: SiGo as SvgComp,
  springboot: SiSpringboot as SvgComp,
  nodejs: SiNodedotjs as SvgComp,
  express: SiExpress as SvgComp,
  grpc: Cable,
  rest: SiOpenapiinitiative as SvgComp,
  lambda: Zap,
  dynamodb: Database,
  s3: HardDrive,
  sns: Radio,
  sqs: Inbox,
  stepfunctions: GitBranch,
  docker: SiDocker as SvgComp,
  kubernetes: SiKubernetes as SvgComp,
  jenkins: SiJenkins as SvgComp,
  argo: SiArgo as SvgComp,
  cdk: Boxes,
  postgresql: SiPostgresql as SvgComp,
  mongodb: SiMongodb as SvgComp,
  redis: SiRedis as SvgComp,
  mysql: SiMysql as SvgComp,
  oracle: Database,
  rabbitmq: SiRabbitmq as SvgComp,
  bullmq: Layers,
  sqssns: DiAws as SvgComp,
  newrelic: SiNewrelic as SvgComp,
  tracing: Activity,
  logs: FileSearch,
  git: SiGit as SvgComp,
  postman: SiPostman as SvgComp,
  sonarqube: SiSonarqubecloud as SvgComp,
  sequelize: SiSequelize as SvgComp,
  prisma: SiPrisma as SvgComp,
};

export interface SkillIconProps {
  iconKey: SkillIconKey;
  className?: string;
  "aria-hidden"?: boolean;
}

export function SkillIcon({
  iconKey,
  className = "h-4 w-4",
  "aria-hidden": ariaHidden = true,
}: SkillIconProps) {
  const Icon = ICON_MAP[iconKey] ?? Code2;
  return (
    <Icon className={className} aria-hidden={ariaHidden} focusable="false" />
  );
}

import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { StageTransition } from './StageTransition.js';
import type { RegulatoryTrack } from './RegulatoryTrack.js';
import type { AccountFreezeChain } from './AccountFreezeChain.js';
import type { GovernorCheck } from './GovernorCheck.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace RegulatorySubmission {
  export type PropertyKeys =
    | 'createdAt'
    | 'currentStage'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isConsequential'
    | 'lastModified'
    | 'regulatoryBody'
    | 'submissionTitle'
    | 'submissionType'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly checkedSubmission: $SingleLinkAccessor<GovernorCheck>;
    readonly freezeChains: AccountFreezeChain.ObjectSet;
    readonly parentTrack: $SingleLinkAccessor<RegulatoryTrack>;
    readonly stageTransitions: StageTransition.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CurrentStage'
     */
    readonly currentStage: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsConsequential'
     */
    readonly isConsequential: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastModified'
     */
    readonly lastModified: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegulatoryBody'
     */
    readonly regulatoryBody: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubmissionTitle'
     */
    readonly submissionTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubmissionType'
     */
    readonly submissionType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RegulatorySubmission, RegulatorySubmission.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegulatorySubmission.Props = keyof RegulatorySubmission.Props,
  > = $Osdk.Instance<RegulatorySubmission, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegulatorySubmission.Props = keyof RegulatorySubmission.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RegulatorySubmission extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RegulatorySubmission';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RegulatorySubmission.ObjectSet;
    props: RegulatorySubmission.Props;
    linksType: RegulatorySubmission.Links;
    strictProps: RegulatorySubmission.StrictProps;
    requiredProps: 'entityId';
    apiName: 'RegulatorySubmission';
    description: 'A single regulatory or certification submission tracked through the full lifecycle stage chain.';
    displayName: 'Regulatory Submission';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      checkedSubmission: $ObjectMetadata.Link<GovernorCheck, false>;
      freezeChains: $ObjectMetadata.Link<AccountFreezeChain, true>;
      parentTrack: $ObjectMetadata.Link<RegulatoryTrack, false>;
      stageTransitions: $ObjectMetadata.Link<StageTransition, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CurrentStage'
       */
      currentStage: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsConsequential'
       */
      isConsequential: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastModified'
       */
      lastModified: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegulatoryBody'
       */
      regulatoryBody: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubmissionTitle'
       */
      submissionTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubmissionType'
       */
      submissionType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.RegulatorySubmission';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const RegulatorySubmission = {
  type: 'object',
  apiName: 'RegulatorySubmission',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RegulatorySubmission',
  },
} satisfies RegulatorySubmission & { internalDoNotUseMetadata: { rid: string } } as RegulatorySubmission;

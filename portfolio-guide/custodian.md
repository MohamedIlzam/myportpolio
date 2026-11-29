# Custodian

## My contribution
Source: [Portfolio contribution summary](https://mohamedilzam.vercel.app/#custodian)

Custodian was a team project. I built tenant-scoped client engagement and approval workflows and worked on audit flags and archiving. I contributed hash-verified PDF reporting, Kafka-compatible Azure Event Hubs integration, Selenium system tests, and deployment validation.

## Services and data
Source: [Custodian architecture diagram](https://mohamedilzam.vercel.app/media/custodian-architecture.webp)

The team built a client lifecycle platform with four independently deployable services: Identity, Workflow, Documents, and Audit. Each service has a separate MySQL data store. Approvals are scoped to the tenant, and asynchronous events connect parts of the workflow.

## Audit integrity and PDF reporting
Source: [Custodian repository](https://github.com/Shajeeve567/Custodian---Client-Life-Cycle-Management-Platform)

I worked on proof-of-delivery reporting with SHA-256 hash-chain verification and PDF output. Linking entries through hashes makes changes detectable when the chain is verified. The report gives reviewers a way to inspect the audit evidence.

## Eventing
Source: [Custodian architecture diagram](https://mohamedilzam.vercel.app/media/custodian-architecture.webp)

I integrated Kafka-compatible messaging with Azure Event Hubs for the cloud deployment. Local development uses Kafka in KRaft mode. This lets the team work with a Kafka-compatible event interface across the two environments.

## Testing and delivery
Source: [Custodian GitHub Actions](https://github.com/Shajeeve567/Custodian---Client-Life-Cycle-Management-Platform/actions)

I contributed Selenium end-to-end scenarios covering authentication, role-based access, document handling, approvals, and audit integrity. I also contributed deployment validation in GitHub Actions across QA, staging, and production.

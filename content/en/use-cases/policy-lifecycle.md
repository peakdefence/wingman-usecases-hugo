---
title: Policy lifecycle
uc: policy-lifecycle
group: accountability
weight: 115
summary: Keep policies and internal rules owned, reviewed on time, approved by the right people and known to those who must follow them.
standards:
- Internal governance rules
- ISO 27001 5.2 and 7.5
- ISO 37301
stages:
- title: Register
  text: Each policy and internal rule is a record with an owner role, a version and the obligations it interprets.
  nodes:
  - document
  - role
  - requirement
  links:
  - role-document
  - requirement-document
  media:
  - en-pub-doc-list
  - en-pub-doc-policy
  ai: Lists documents with no owner or no link to an obligation.
  decides: Management assigns owners.
- title: Review on schedule
  text: Every document has a review cycle. The review arrives as a task for the owner before the date.
  nodes:
  - plan
  - document
  - task
  links:
  - plan-document
  - document-task
  - task-plan
  media:
  - en-pub-policy-review-task
  ai: Creates the review tasks and chases overdue ones.
  decides: The owner reviews.
- title: Update
  text: A change to a policy shows the controls it describes and the processes it covers, so the practice changes with the text.
  nodes:
  - document
  - control
  - asset
  links:
  - control-document
  - document-asset
  media:
  - en-pub-ctl-conflict
  - en-pub-risk-conflict
  ai: Lists the controls and processes the changed sections concern.
  decides: The owner updates the document; control owners confirm.
- title: Approve
  text: The new version is approved by the role that has the right to approve it, and the approval is kept with its date.
  nodes:
  - document
  - role
  - person
  links:
  - role-document
  - person-role
  ai: Prepares the approval request with what changed and why.
  decides: The approving role approves.
- title: Make it known
  text: The people who must follow the policy get a task to read and acknowledge it, so there is a record of who was told.
  nodes:
  - document
  - task
  - person
  links:
  - document-task
  - person-task
  media:
  - task-list
  ai: Creates the tasks for the people concerned and follows them.
  decides: Each person acknowledges.
---

## Step 1  Organisation Setup

--Org Signup
--Create brand
-- Connect social Acoounts (OAuth) 
-- Assign roles


<<Sytem Deisgn>>
User -> Auth Service -> Organisation Created
                     -> Brand Created
                     -> Social Account Tokens   Encrypted + Stored


**Tokens Encrypted at rest**

## Step 2 Content Creation Start 
User : 
    Uploads multiple images / videos
    Adds Prompt
    Enable Platforms 

<<System Design>>
Frontend -> API -> Create content_batch -> Store media in cloud storage -> Save metadata in db

**Media never stored in DB — only URLs.**


## Step 3 Base Content Generation

API-> LLM Service (Abstraction Layer) -> External LLM Provider -> Structured JSON Response 

**Save in base_64 content**
This is platform neutral structured draft



## Step  4 Platform Draft Generation
System checks enabled platforms

For each enabled platform : 
    create DraftJob
    Push to Queue

Draft Worker → LLM Service → Provider → Save platform_draft

**Drafts Saved Independently**


## Step 5 Editorial Workflows

Each Draft

Status :
    Draft
    in_review
    approved
    scheduled

ROle based editing 
All changes logged 
Audit trail maintained 


## Step 6 - Approval + Scheduling

User clicks :
    Approves and Post now 
    OR 
    Approve and Schedule 


    Sytem : Create Post Job 
    Push to Publishing Queue

No direct API Calls here 


## Step 7 -  Publishing engine 

Publishing Worker 
Fetch Job 
Decrypt Token 
Call Platform API 
Handle Retry / Backoff 
Update Status
f fail:
Retry with exponential backoff.

If repeated fail:
Mark failed + notify.



## STEP 8 — Analytics Collector


After publishing:
Background job:
Fetch engagement data
Store in engagement_metrics
Data used later for:
Performance Intelligence.



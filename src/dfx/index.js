import { Actor, HttpAgent } from '@dfinity/agent';
import { idlFactory as caseReportingIDL, canisterId as caseReportingCanisterId } from '../declarations/case_reporting';

const agent = new HttpAgent({ host: 'http://127.0.0.1:8000' }); // Ensure the port matches your local server
const caseReportingActor = Actor.createActor(caseReportingIDL, {
  agent,
  canisterId: 'bw4dl-smaaa-aaaaa-qaacq-cai', // Updated to the mainnet canister ID
});

export default caseReportingActor;

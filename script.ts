type PTypes = string | number | number[] | boolean;

type TCandidate = 'Augustine' | 'Kosisochukwu' ;

const candidates: TCandidate[] = ['Augustine', 'Kosisochukwu',];
const candidate = candidates[0]

// type ETCandidate= TCandidate & {
//   tg:number
// }

// candidates.push('Augustine')

const voters = [
  'Stephanie',
  'Rita',
  'James',
  'Peter',
  'Victor',
  'Anthony',
  'Charles',
  'Augustine',
  'Lillian',
  'Gabriel',
  'Christopher',
  'Kosisochukwu',
  'Bonaventure',
  'Abigail',
  'David',
  'Amarachi',
  'Loveth',
  'Chidimma',
  'Ifeanyi',
  'Majesty',
] as const;


type Mate = {
  name: string;
  age: number;
}


// voters.push('Majesty')

type TVoters = typeof voters[number];
let voteCount: number = 0;

type TPoll = Record<TCandidate, number>

const poll: TPoll = {
  'Augustine': 0,
  'Kosisochukwu': 0
};

interface Result {
  total: number;
  winner: TCandidate;
  poll: TPoll;
}

const result: Partial<Result> = {};

const getResult = (): Partial<Result> => {
   return result
};

const getWinner = (): TCandidate | undefined => {
   return result.winner
};


const checkResult = (candidate:TCandidate): number|undefined => {
   
   return result.poll?.[candidate]
}



const votingRecord: Record<TVoters, TCandidate> = {
  'Stephanie': "Augustine",
  'Rita': "Kosisochukwu",
  'James': "Augustine",
  'Peter': "Kosisochukwu",
  'Victor': "Kosisochukwu",
  'Anthony': "Kosisochukwu",
  'Charles': "Augustine",
  'Augustine': "Kosisochukwu",
  'Lillian': "Augustine",
  'Gabriel': "Kosisochukwu",
  'Christopher': "Augustine",
  'Kosisochukwu': "Augustine",
  'Bonaventure': "Augustine",
  'Abigail': "Augustine",
  'David': "Augustine",
  'Amarachi': "Augustine",
  'Loveth': "Kosisochukwu",
  'Chidimma': "Augustine",
  'Ifeanyi': "Kosisochukwu",
  'Majesty': "Augustine",
}



const vote = (voter: TVoters) => {
  const whoisVoting = voter;
  const whichCandidate = votingRecord[whoisVoting];
  if (result.poll) {
      result.poll[whichCandidate] = (result.poll[whichCandidate] ?? 0) + 1;
  } else {
    result.poll = poll
    result.poll[whichCandidate] = (result.poll[whichCandidate] ?? 0) + 1;
  }
  result.total = (result.total ?? 0) + 1;

  console.log({result})
}


const election = (voters: readonly TVoters[]) => {
  
  result.poll = { 'Augustine': 0, 'Kosisochukwu': 0 };
  result.total = 0;

  voters.forEach((voter) => {
    vote(voter)
  })



  if((result.poll?.Augustine??0) >( result.poll?.Kosisochukwu??0)) {
    result.winner = "Augustine";
  } else {
    result.winner = "Kosisochukwu";
  }



}


const electionResult = getResult()

console.log(electionResult)

const voteButton = document.getElementById("cast-vote");

voteButton?.addEventListener("click", () => {
    
const candidateElement = document.getElementById("candidate") as HTMLSelectElement;
const voterElement = document.getElementById("voter") as HTMLSelectElement; 

const selectedCandidate = candidateElement?.value as TCandidate; 
const selectedVoter = voterElement?.value as TVoters; 


if (!selectedVoter || !(selectedVoter in votingRecord) || !candidates.includes(selectedCandidate)) {
  return;
}

votingRecord[selectedVoter] = selectedCandidate;

election(voters);

const newPoll = Object.entries(result.poll);

const candidateOneArray = newPoll[0];
const candidateTwoArray = newPoll[1];

const [candidateOneName,candidateOneVote] = candidateOneArray;
const [candidateTwoName,candidateTwoVote] = candidateTwoArray;

const candidate1 = document.getElementById("candidate1")
const candidate2 = document.getElementById("candidate2")
candidate1.innerText = `${candidateOneName}: ${candidateOneVote}`;
candidate2.innerText = `${candidateTwoName}: ${candidateTwoVote}`


const total = result.total ?? 0;
const augustineVotes = result.poll?.Augustine ?? 0;
const kosiVotes = result.poll?.Kosisochukwu ?? 0;
const augustinePct = total > 0 ? (augustineVotes / total) * 100 : 50;
const kosiPct = total > 0 ? (kosiVotes / total) * 100 : 50;

const barAugustine = document.getElementById("bar-augustine");
const barKosi = document.getElementById("bar-kosisochukwu");
if (barAugustine) barAugustine.style.width = `${augustinePct}%`;
if (barKosi) barKosi.style.width = `${kosiPct}%`;

const totalVotesElement = document.getElementById("total-votes");
if (totalVotesElement) totalVotesElement.innerText = `${total} / ${voters.length} votes cast`;

const winner = getWinner();
const checkResultElement = document.getElementById("check-result");
if (checkResultElement && winner) {
  const winnerVotes = checkResult(winner);
  checkResultElement.innerText = `${winner} is leading with ${winnerVotes} of ${total} votes.`;
}

})
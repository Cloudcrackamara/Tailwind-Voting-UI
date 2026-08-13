"use strict";
const candidates = ['Augustine', 'Kosisochukwu',];
const candidate = candidates[0];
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
];
let voteCount = 0;
const poll = {
    'Augustine': 0,
    'Kosisochukwu': 0
};
const result = {};
const getResult = () => {
    return result;
};
const getWinner = () => {
    return result.winner;
};
const checkResult = (candidate) => {
    
    return result.poll?.[candidate];
};
const votingRecord = {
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
};
const vote = (voter) => {
    const whoisVoting = voter;
    const whichCandidate = votingRecord[whoisVoting];
    if (result.poll) {
        result.poll[whichCandidate] = (result.poll[whichCandidate] ?? 0) + 1;
    }
    else {
        result.poll = poll;
        result.poll[whichCandidate] = (result.poll[whichCandidate] ?? 0) + 1;
    }
    result.total = (result.total ?? 0) + 1;
    console.log({ result });
};

const election = (voters) => {
   
    result.poll = { 'Augustine': 0, 'Kosisochukwu': 0 };
    result.total = 0;
    voters.forEach((voter) => {
        vote(voter);
    });
    if ((result.poll?.Augustine ?? 0) > (result.poll?.Kosisochukwu ?? 0)) {
        result.winner = "Augustine";
    }
    else {
        result.winner = "Kosisochukwu";
    }
};

const electionResult = getResult();
console.log(electionResult);
const voteButton = document.getElementById("cast-vote");
voteButton?.addEventListener("click", () => {
    const candidateElement = document.getElementById("candidate");
    const voterElement = document.getElementById("voter");
    const selectedCandidate = candidateElement?.value;
    const selectedVoter = voterElement?.value;
    // Guard against the placeholder options ("Select candidate" / "Voter")
    // being submitted as if they were real choices.
    if (!selectedVoter || !(selectedVoter in votingRecord) || !candidates.includes(selectedCandidate)) {
        return;
    }
    votingRecord[selectedVoter] = selectedCandidate;
    election(voters);
    const newPoll = Object.entries(result.poll);
    const candidateOneArray = newPoll[0];
    const candidateTwoArray = newPoll[1];
    const [candidateOneName, candidateOneVote] = candidateOneArray;
    const [candidateTwoName, candidateTwoVote] = candidateTwoArray;
    const candidate1 = document.getElementById("candidate1");
    const candidate2 = document.getElementById("candidate2");
    candidate1.innerText = `${candidateOneName}: ${candidateOneVote}`;
    candidate2.innerText = `${candidateTwoName}: ${candidateTwoVote}`;
    // Live scoreboard bar: width of each side reflects its share of votes cast.
    const total = result.total ?? 0;
    const augustineVotes = result.poll?.Augustine ?? 0;
    const kosiVotes = result.poll?.Kosisochukwu ?? 0;
    const augustinePct = total > 0 ? (augustineVotes / total) * 100 : 50;
    const kosiPct = total > 0 ? (kosiVotes / total) * 100 : 50;
    const barAugustine = document.getElementById("bar-augustine");
    const barKosi = document.getElementById("bar-kosisochukwu");
    if (barAugustine)
        barAugustine.style.width = `${augustinePct}%`;
    if (barKosi)
        barKosi.style.width = `${kosiPct}%`;
    const totalVotesElement = document.getElementById("total-votes");
    if (totalVotesElement)
        totalVotesElement.innerText = `${total} / ${voters.length} votes cast`;
    // Winner readout — this has to run after election(), on every click,
    // not once at page load, otherwise result.winner is still undefined.
    const winner = getWinner();
    const checkResultElement = document.getElementById("check-result");
    if (checkResultElement && winner) {
        const winnerVotes = checkResult(winner);
        checkResultElement.innerText = `${winner} is leading with ${winnerVotes} of ${total} votes.`;
    }
});
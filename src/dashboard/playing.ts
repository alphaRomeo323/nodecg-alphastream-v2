import type { PlaybackReplicant } from '../types/schemas/playbackReplicant';


//Rep
const playbackRep = nodecg.Replicant<PlaybackReplicant>('playback');
const gameBGMRep = nodecg.Replicant<Boolean>("gameBGM");
//Elm
const stateElm = document.querySelector<HTMLElement>("#state")!;
const titleElm = document.querySelector<HTMLElement>("#title")!;
const artistElm = document.querySelector<HTMLElement>("#artist")!;
const albumElm = document.querySelector<HTMLElement>("#album")!;
const checkInput = document.querySelector<HTMLInputElement>("#gameBGM")!;

NodeCG.waitForReplicants(playbackRep, gameBGMRep).then(() => {
	//現在の再生曲を表示	
	playbackRep.on('change', (newVal) => {
		if(newVal !== undefined){
			switch(newVal.state){
				case 0: stateElm.innerText = "stop";		break;
				case 1: stateElm.innerText = "play_arrow";	break;
				case 2:	stateElm.innerText = "pause";     	break;
			}
			titleElm.innerText = newVal.title;
			artistElm.innerText = newVal.artist || "";
			albumElm.innerText = newVal.album || "";
		}
	});
	//ゲームBGMモードの変更
	gameBGMRep.on("change", newValue => {
		if (typeof newValue === "boolean"){
			checkInput.checked = newValue;
		}
	});
	checkInput.addEventListener("change", ()=>{
		gameBGMRep.value = checkInput.checked;
	});
});

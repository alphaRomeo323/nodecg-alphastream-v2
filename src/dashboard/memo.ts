const memoRep = nodecg.Replicant<string>("memo");
const memoHistory = nodecg.Replicant<string[]>("memoHistory", { defaultValue: [] });

const applyElm = document.querySelector<HTMLButtonElement>("#apply")!;
const clearElm = document.querySelector<HTMLButtonElement>("#clear")!;
const memoElm = document.querySelector<HTMLInputElement>("#memo")!;
const historyElm = document.querySelector<HTMLUListElement>("#memo-history")!;
const historyItem = document.querySelector<HTMLTemplateElement>("#history-item")!;

NodeCG.waitForReplicants(memoRep, memoHistory).then(() => {
    memoRep.on("change", newValue => {
        memoElm.value = newValue ?? "";
    });

    memoHistory.on("change", entries => {
        historyElm.replaceChildren();
        entries?.forEach((memo, index) => {
            const row = historyItem.content.cloneNode(true) as DocumentFragment;
            row.querySelector("span")!.textContent = memo;
            row.querySelector<HTMLButtonElement>(".apply")!.onclick = () => {
                memoRep.value = memo;
                memoElm.value = memo;
            };
            row.querySelector<HTMLButtonElement>(".remove")!.onclick = () => {
                memoHistory.value?.splice(index, 1);
            };
            historyElm.append(row);
        });
    });

    applyElm.onclick = () => {
        memoRep.value = memoElm.value;
        memoHistory.value = [...(memoHistory.value ?? []), memoElm.value];
    };
    clearElm.onclick = () => {
        memoRep.value = "";
        memoElm.value = "";
    };
});

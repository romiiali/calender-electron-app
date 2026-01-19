function updateCalender(){
    const now = new Date();
    const dayNum= now.getDate();
    const year=now.getFullYear();
    const hours=now.getHours() + 12;
    const minutes=now.getMinutes();
    const seconds=now.getSeconds();
    const time= hours+":"+minutes+":"+seconds;

    const monthNames = ["january", "february", "march", "april", "may",
        "june", "july", "august", "september", "october", "november", "december"];
    const dayNames=['monday','tuesday','wednesday','thursday','friday','saturday','sunday']

    const month= monthNames[now.getMonth()];
    const day = dayNames[now.getDay()-1];

    document.getElementsByClassName("day")[0].textContent=getPrefix(dayNum);
    document.getElementsByClassName("day")[1].textContent=day;
    document.querySelector(".month").textContent=month;
    document.querySelector(".year").textContent=year;
    document.querySelector('.time').textContent=time;

}

function getPrefix(n){
    if (n===1|| n===21||n===31) return n+'st'
    else if(n===2||n===22||n===32) return n+ 'nd'
    else if (n===3||n===23||n===33) return n + 'rd'
    else return n+ 'th';
}
window.onload=updateCalender();
setInterval(updateCalender,1000);
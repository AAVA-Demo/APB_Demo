(function(){
'use strict';
class KPISummary{
constructor(data){
this.monthlySpend=data.monthlySpend||0;
this.totalCreditLimit=data.totalCreditLimit||0;
this.availableCredit=data.availableCredit||0;
this.outstandingAmount=data.outstandingAmount||0;
this.lastUpdated=new Date(data.lastUpdated||Date.now());
}
get creditUtilization(){
if(this.totalCreditLimit===0)return 0;
return((this.totalCreditLimit-this.availableCredit)/this.totalCreditLimit*100).toFixed(2);
}
}
window.KPISummary=KPISummary;
})();
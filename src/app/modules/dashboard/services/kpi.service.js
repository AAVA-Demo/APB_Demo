(function(){
'use strict';
angular.module('creditCardDashboard').service('KPIService',['$q','CreditCardService','TransactionService',function($q,CreditCardService,TransactionService){
var cache=null;
var cacheTime=null;
var TTL=120000;
this.getKPIs=function(){
if(cache&&cacheTime&&(Date.now()-cacheTime<TTL)){
return $q.resolve(cache);
}
var promises={
cards:CreditCardService.getCards(),
transactions:TransactionService.getTransactions()
};
return $q.all(promises).then(function(results){
var cards=results.cards||[];
var transactions=results.transactions||[];
var kpis=aggregateKPIs(cards,transactions);
cache=kpis;
cacheTime=Date.now();
return kpis;
});
};
function aggregateKPIs(cards,transactions){
var totalCreditLimit=0;
var availableCredit=0;
var outstandingAmount=0;
cards.forEach(function(card){
totalCreditLimit+=card.creditLimit||0;
availableCredit+=card.availableCredit||0;
outstandingAmount+=card.outstandingAmount||0;
});
var currentMonth=new Date().getMonth();
var currentYear=new Date().getFullYear();
var monthlySpend=transactions.filter(function(t){
var tDate=new Date(t.date);
return tDate.getMonth()===currentMonth&&tDate.getFullYear()===currentYear;
}).reduce(function(sum,t){
return sum+(t.amount||0);
},0);
return{
monthlySpend:monthlySpend,
totalCreditLimit:totalCreditLimit,
availableCredit:availableCredit,
outstandingAmount:outstandingAmount
};
}
}]);
})();
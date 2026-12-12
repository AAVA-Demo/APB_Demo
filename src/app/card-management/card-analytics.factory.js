(function(){
'use strict';
angular.module('creditCard.management').factory('CardAnalyticsFactory',CardAnalyticsFactory);
function CardAnalyticsFactory(){
return{
analyzeCardSpending:function(cards,cardTransactionMap){
const currentMonth=new Date().getMonth();
const currentYear=new Date().getFullYear();
const analytics=cards.map(card=>{
const transactions=cardTransactionMap[card.cardId]||[];
const monthlyTransactions=transactions.filter(txn=>{
const txnDate=new Date(txn.date);
return txnDate.getMonth()===currentMonth&&txnDate.getFullYear()===currentYear;
});
const monthlySpend=monthlyTransactions.reduce((sum,txn)=>sum+txn.amount,0);
const utilizationRate=card.creditLimit>0?(card.currentBalance/card.creditLimit)*100:0;
return{
cardId:card.cardId,
cardName:card.cardName,
cardNumber:card.cardNumber,
cardType:card.cardType,
creditLimit:card.creditLimit,
currentBalance:card.currentBalance,
availableCredit:card.availableCredit,
outstandingAmount:card.outstandingAmount,
status:card.status,
monthlySpend:monthlySpend,
totalTransactions:monthlyTransactions.length,
utilizationRate:utilizationRate.toFixed(2)
};
});
analytics.sort((a,b)=>b.monthlySpend-a.monthlySpend);
analytics.forEach((item,index)=>{
item.rank=index+1;
});
return analytics;
}
};
}
})();
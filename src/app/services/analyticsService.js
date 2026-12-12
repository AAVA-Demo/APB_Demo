(function(){
'use strict';
angular.module('creditCardApp').service('analyticsService',[function(){
this.aggregateByCategory=function(transactions){
const categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
const categoryMap={};
categories.forEach(cat=>{
categoryMap[cat]={category:cat,totalAmount:0,transactionCount:0,percentage:0};
});
transactions.forEach(txn=>{
if(categoryMap[txn.category]){
categoryMap[txn.category].totalAmount+=txn.amount;
categoryMap[txn.category].transactionCount++;
}
});
const totalSpend=transactions.reduce((sum,txn)=>sum+txn.amount,0);
const result=[];
categories.forEach(cat=>{
const data=categoryMap[cat];
data.percentage=totalSpend>0?((data.totalAmount/totalSpend)*100).toFixed(2):0;
result.push(data);
});
return result;
};
this.aggregateByMonth=function(transactions){
const monthMap={};
transactions.forEach(txn=>{
const date=new Date(txn.transactionDate);
const monthKey=date.getFullYear()+'-'+(date.getMonth()+1).toString().padStart(2,'0');
if(!monthMap[monthKey]){
monthMap[monthKey]={month:monthKey,totalSpend:0};
}
monthMap[monthKey].totalSpend+=txn.amount;
});
const result=Object.values(monthMap).sort((a,b)=>a.month.localeCompare(b.month));
return result;
};
this.aggregateByCard=function(transactions){
const cardMap={};
transactions.forEach(txn=>{
if(!cardMap[txn.cardId]){
cardMap[txn.cardId]={cardId:txn.cardId,cardName:txn.cardName,totalSpend:0};
}
cardMap[txn.cardId].totalSpend+=txn.amount;
});
const result=Object.values(cardMap);
return result;
};
}]);
})();
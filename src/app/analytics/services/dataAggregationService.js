(function(){
'use strict';
angular.module('analyticsModule').service('dataAggregationService',[function(){
const categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
this.aggregateByCategory=function(transactions){
const categoryMap={};
categories.forEach(function(cat){categoryMap[cat]={category:cat,totalAmount:0,percentage:0,transactionCount:0};});
let grandTotal=0;
transactions.forEach(function(txn){
if(categoryMap[txn.category]){
categoryMap[txn.category].totalAmount+=txn.amount;
categoryMap[txn.category].transactionCount++;
grandTotal+=txn.amount;
}
});
const result=[];
categories.forEach(function(cat){
const item=categoryMap[cat];
item.percentage=grandTotal>0?((item.totalAmount/grandTotal)*100).toFixed(2):0;
result.push(item);
});
return result;
};
this.aggregateByMonth=function(transactions){
const monthMap={};
transactions.forEach(function(txn){
const date=new Date(txn.transactionDate);
const key=date.getFullYear()+'-'+(date.getMonth()+1);
if(!monthMap[key]){
monthMap[key]={month:date.toLocaleString('default',{month:'short'}),year:date.getFullYear(),totalSpend:0,categoryBreakdown:{}};
}
monthMap[key].totalSpend+=txn.amount;
if(!monthMap[key].categoryBreakdown[txn.category]){
monthMap[key].categoryBreakdown[txn.category]=0;
}
monthMap[key].categoryBreakdown[txn.category]+=txn.amount;
});
const result=[];
for(const key in monthMap){
result.push(monthMap[key]);
}
result.sort(function(a,b){return(a.year-b.year)||(parseInt(a.month)-parseInt(b.month));});
return result;
};
this.aggregateByCard=function(transactions){
const cardMap={};
transactions.forEach(function(txn){
if(!cardMap[txn.cardId]){
cardMap[txn.cardId]={cardId:txn.cardId,cardName:txn.cardName,totalSpend:0,categoryBreakdown:{}};
}
cardMap[txn.cardId].totalSpend+=txn.amount;
if(!cardMap[txn.cardId].categoryBreakdown[txn.category]){
cardMap[txn.cardId].categoryBreakdown[txn.category]=0;
}
cardMap[txn.cardId].categoryBreakdown[txn.category]+=txn.amount;
});
const result=[];
for(const cardId in cardMap){
result.push(cardMap[cardId]);
}
return result;
};
}]);
})();
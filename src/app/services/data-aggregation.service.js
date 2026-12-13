(function(){
'use strict';
angular.module('creditCardApp').service('DataAggregationService',[function(){
const self=this;
self.aggregateByMonth=function(transactions){
if(!transactions||!Array.isArray(transactions))return[];
const monthMap={};
transactions.forEach(function(txn){
const date=new Date(txn.transactionDate);
const monthKey=date.getFullYear()+'-'+(String(date.getMonth()+1).padStart(2,'0'));
if(!monthMap[monthKey]){
monthMap[monthKey]={month:monthKey,totalSpend:0};
}
monthMap[monthKey].totalSpend+=txn.amount;
});
return Object.values(monthMap).sort(function(a,b){
return a.month.localeCompare(b.month);
});
};
self.aggregateByCard=function(transactions){
if(!transactions||!Array.isArray(transactions))return[];
const cardMap={};
transactions.forEach(function(txn){
if(!cardMap[txn.cardId]){
cardMap[txn.cardId]={cardId:txn.cardId,cardName:txn.cardName||'Card '+txn.cardId,totalSpend:0};
}
cardMap[txn.cardId].totalSpend+=txn.amount;
});
return Object.values(cardMap);
};
self.aggregateByCategory=function(transactions){
if(!transactions||!Array.isArray(transactions))return[];
const categoryMap={};
let totalSpend=0;
transactions.forEach(function(txn){
const cat=txn.category||'Miscellaneous';
if(!categoryMap[cat]){
categoryMap[cat]={category:cat,totalSpend:0};
}
categoryMap[cat].totalSpend+=txn.amount;
totalSpend+=txn.amount;
});
const result=Object.values(categoryMap);
result.forEach(function(item){
item.percentage=totalSpend>0?(item.totalSpend/totalSpend*100).toFixed(2):0;
});
return result;
};
}]);
})();
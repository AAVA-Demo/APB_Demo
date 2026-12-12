(function(){
'use strict';
angular.module('spendingAnalytics').factory('DataAggregatorFactory',DataAggregatorFactory);
function DataAggregatorFactory(){
return{
aggregateByMonth:function(transactions){
const monthMap={};
transactions.forEach(function(txn){
const date=new Date(txn.transactionDate);
const monthKey=date.getFullYear()+'-'+String(date.getMonth()+1).padStart(2,'0');
if(!monthMap[monthKey]){
monthMap[monthKey]={month:monthKey,totalSpend:0};
}
monthMap[monthKey].totalSpend+=txn.amount;
});
const result=Object.keys(monthMap).map(function(key){return monthMap[key];});
result.sort(function(a,b){return a.month.localeCompare(b.month);});
return result;
},
aggregateByCard:function(transactions){
const cardMap={};
transactions.forEach(function(txn){
if(!cardMap[txn.cardId]){
cardMap[txn.cardId]={cardId:txn.cardId,cardLabel:txn.cardLabel,totalSpend:0};
}
cardMap[txn.cardId].totalSpend+=txn.amount;
});
return Object.keys(cardMap).map(function(key){return cardMap[key];});
},
aggregateByCategory:function(transactions){
const categoryMap={};
const categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
categories.forEach(function(cat){
categoryMap[cat]={category:cat,totalSpend:0};
});
transactions.forEach(function(txn){
if(categoryMap[txn.merchantCategory]){
categoryMap[txn.merchantCategory].totalSpend+=txn.amount;
}
});
return Object.keys(categoryMap).map(function(key){return categoryMap[key];});
}
};
}
})();
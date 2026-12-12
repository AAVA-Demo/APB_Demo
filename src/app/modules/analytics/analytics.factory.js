(function(){
'use strict';
angular.module('app.analytics').factory('DataAggregationFactory',[function(){
return{
aggregateByCategory:function(transactions){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var categoryMap={};
var total=0;
categories.forEach(function(cat){categoryMap[cat]=0;});
transactions.forEach(function(txn){
if(categoryMap[txn.category]!==undefined){
categoryMap[txn.category]+=txn.amount;
total+=txn.amount;
}
});
var result=[];
categories.forEach(function(cat){
result.push({category:cat,amount:categoryMap[cat],percentage:total>0?(categoryMap[cat]/total*100):0});
});
return result;
},
aggregateByMonth:function(transactions){
var monthMap={};
transactions.forEach(function(txn){
var date=new Date(txn.date);
var monthKey=date.getFullYear()+'-'+(date.getMonth()+1);
if(!monthMap[monthKey]){
monthMap[monthKey]=0;
}
monthMap[monthKey]+=txn.amount;
});
var result=[];
for(var month in monthMap){
result.push({month:month,totalSpend:monthMap[month]});
}
result.sort(function(a,b){return a.month.localeCompare(b.month);});
return result;
},
aggregateByCard:function(transactions){
var cardMap={};
transactions.forEach(function(txn){
if(!cardMap[txn.cardId]){
cardMap[txn.cardId]={cardId:txn.cardId,cardName:txn.cardName,totalSpend:0};
}
cardMap[txn.cardId].totalSpend+=txn.amount;
});
var result=[];
for(var cardId in cardMap){
result.push(cardMap[cardId]);
}
return result;
}
};
}]);
})();
(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsService',[function(){
var vm=this;
var analyticsCache={data:null,timestamp:null};
var CACHE_DURATION=300000;
vm.aggregateByCategory=function(transactions){
if(!transactions||!transactions.length)return[];
var categoryMap={};
var total=0;
transactions.forEach(function(txn){
var cat=txn.category||'Miscellaneous';
if(!categoryMap[cat]){
categoryMap[cat]=0;
}
categoryMap[cat]+=txn.amount;
total+=txn.amount;
});
var result=[];
for(var cat in categoryMap){
result.push({category:cat,totalAmount:categoryMap[cat],percentage:total>0?(categoryMap[cat]/total*100).toFixed(2):0});
}
return result;
};
vm.aggregateByMonth=function(transactions){
if(!transactions||!transactions.length)return[];
var monthMap={};
transactions.forEach(function(txn){
var date=new Date(txn.date);
var monthKey=date.getFullYear()+'-'+(date.getMonth()+1).toString().padStart(2,'0');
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
};
vm.aggregateByCard=function(transactions){
if(!transactions||!transactions.length)return[];
var cardMap={};
transactions.forEach(function(txn){
var cardId=txn.cardId||'Unknown';
if(!cardMap[cardId]){
cardMap[cardId]={cardId:cardId,cardName:txn.cardName||'Card '+cardId,totalSpend:0};
}
cardMap[cardId].totalSpend+=txn.amount;
});
var result=[];
for(var cardId in cardMap){
result.push(cardMap[cardId]);
}
return result;
};
}]);
})();
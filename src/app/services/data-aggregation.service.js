(function(){
'use strict';
angular.module('creditCardApp').service('DataAggregationService',[function(){
const self=this;
self.aggregateData=function(transactions){
if(!transactions||!transactions.length){
return{categorySpends:[],monthlyTrends:[],cardWiseSpends:[]};
}
const categoryMap={};
const monthMap={};
const cardMap={};
transactions.forEach(function(txn){
if(categoryMap[txn.category]){
categoryMap[txn.category]+=txn.amount;
}else{
categoryMap[txn.category]=txn.amount;
}
const month=txn.date.substring(0,7);
if(monthMap[month]){
monthMap[month]+=txn.amount;
}else{
monthMap[month]=txn.amount;
}
if(cardMap[txn.cardId]){
cardMap[txn.cardId].totalSpend+=txn.amount;
}else{
cardMap[txn.cardId]={cardId:txn.cardId,cardNumber:txn.cardNumber||'**** **** **** '+txn.cardId,totalSpend:txn.amount};
}
});
const categorySpends=Object.keys(categoryMap).map(function(cat){
return{category:cat,totalAmount:categoryMap[cat]};
});
const monthlyTrends=Object.keys(monthMap).sort().map(function(mon){
return{month:mon,totalSpend:monthMap[mon]};
});
const cardWiseSpends=Object.values(cardMap);
return{categorySpends:categorySpends,monthlyTrends:monthlyTrends,cardWiseSpends:cardWiseSpends};
};
}]);
})();
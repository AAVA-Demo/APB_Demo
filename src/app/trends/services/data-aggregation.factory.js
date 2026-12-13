(function(){
'use strict';
angular.module('trendsModule').factory('DataAggregationFactory',['$http','$q',function($http,$q){
return{aggregateByMonth:function(transactions){
var map={};
transactions.forEach(function(txn){
var month=new Date(txn.date).toISOString().substring(0,7);
if(!map[month]){map[month]={month:month,totalSpend:0};}
map[month].totalSpend+=txn.amount;
});
return Object.values(map);
},aggregateByCard:function(transactions){
var map={};
transactions.forEach(function(txn){
if(!map[txn.cardId]){map[txn.cardId]={cardId:txn.cardId,totalSpend:0};}
map[txn.cardId].totalSpend+=txn.amount;
});
return Object.values(map);
}};
}]);
})();
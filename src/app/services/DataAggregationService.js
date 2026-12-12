(function(){
'use strict';
angular.module('creditCardApp').factory('DataAggregationService',[function(){
return{
aggregateByCategory:function(transactions){
const categoryMap={};
transactions.forEach(function(txn){
if(!categoryMap[txn.category]){
categoryMap[txn.category]=0;
}
categoryMap[txn.category]+=txn.amount;
});
return Object.keys(categoryMap).map(function(category){
return{category:category,totalAmount:categoryMap[category]};
});
},
aggregateByMonth:function(transactions){
const monthMap={};
transactions.forEach(function(txn){
const date=new Date(txn.transactionDate);
const monthKey=date.toLocaleString('default',{month:'short',year:'numeric'});
if(!monthMap[monthKey]){
monthMap[monthKey]=0;
}
monthMap[monthKey]+=txn.amount;
});
return Object.keys(monthMap).map(function(month){
return{month:month,totalSpend:monthMap[month]};
});
},
aggregateByCard:function(transactions){
const cardMap={};
transactions.forEach(function(txn){
if(!cardMap[txn.cardId]){
cardMap[txn.cardId]={cardId:txn.cardId,cardName:txn.cardName||'Card '+txn.cardId,totalSpend:0};
}
cardMap[txn.cardId].totalSpend+=txn.amount;
});
return Object.keys(cardMap).map(function(cardId){
return cardMap[cardId];
});
}
};
}]);
})();
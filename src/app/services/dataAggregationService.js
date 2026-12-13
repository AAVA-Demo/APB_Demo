(function(){
'use strict';
angular.module('creditCardApp').service('dataAggregationService',['categoryMapperService',function(categoryMapperService){
this.aggregateByCategory=function(transactions){
const categoryMap={};
transactions.forEach(function(t){
const category=categoryMapperService.mapCategory(t.category);
if(!categoryMap[category]){
categoryMap[category]=0;
}
categoryMap[category]+=t.amount;
});
return Object.keys(categoryMap).map(function(category){
return{category:category,totalAmount:categoryMap[category]};
});
};
this.aggregateByMonth=function(transactions){
const monthMap={};
transactions.forEach(function(t){
const date=new Date(t.date);
const monthKey=date.getFullYear()+'-'+(date.getMonth()+1).toString().padStart(2,'0');
if(!monthMap[monthKey]){
monthMap[monthKey]=0;
}
monthMap[monthKey]+=t.amount;
});
return Object.keys(monthMap).sort().map(function(month){
return{month:month,totalAmount:monthMap[month]};
});
};
this.aggregateByCard=function(transactions){
const cardMap={};
transactions.forEach(function(t){
if(!cardMap[t.cardId]){
cardMap[t.cardId]=0;
}
cardMap[t.cardId]+=t.amount;
});
return Object.keys(cardMap).map(function(cardId){
return{cardId:cardId,totalAmount:cardMap[cardId]};
});
};
}]);
})();
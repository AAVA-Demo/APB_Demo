(function(){
'use strict';
angular.module('app.transactions').filter('transactionFilter',[function(){
return function(transactions,filters){
if(!filters)return transactions;
var filtered=transactions;
if(filters.cardId){
filtered=filtered.filter(function(t){return t.cardId===filters.cardId;});
}
if(filters.category){
filtered=filtered.filter(function(t){return t.category===filters.category;});
}
if(filters.startDate){
filtered=filtered.filter(function(t){return new Date(t.date)>=new Date(filters.startDate);});
}
if(filters.endDate){
filtered=filtered.filter(function(t){return new Date(t.date)<=new Date(filters.endDate);});
}
return filtered;
};
}]);
})();
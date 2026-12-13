(function(){
'use strict';
angular.module('creditCardApp').service('TransactionManagementService',[function(){
this.sortTransactions=function(transactions,sortBy){
var order=sortBy==='date'?'desc':'asc';
return _.orderBy(transactions,[sortBy],[order]);
};
this.filterTransactions=function(transactions,filter){
var result=transactions;
if(filter.cardId)result=result.filter(function(t){return t.cardId===filter.cardId;});
if(filter.category)result=result.filter(function(t){return t.category===filter.category;});
if(filter.dateFrom)result=result.filter(function(t){return t.date>=filter.dateFrom;});
if(filter.dateTo)result=result.filter(function(t){return t.date<=filter.dateTo;});
if(filter.searchTerm){
var lower=filter.searchTerm.toLowerCase();
result=result.filter(function(t){
return(t.merchant&&t.merchant.toLowerCase().indexOf(lower)>-1)||(t.description&&t.description.toLowerCase().indexOf(lower)>-1);
});
}
return result;
};
}]);
})();
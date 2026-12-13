(function(){
'use strict';
angular.module('transactionManagement').service('SearchFilterService',['$timeout','$q',function($timeout,$q){
var vm=this;
var searchTimeout=null;
vm.applySearch=function(searchTerm){
var deferred=$q.defer();
if(searchTimeout){
$timeout.cancel(searchTimeout);
}
searchTimeout=$timeout(function(){
deferred.resolve();
},300);
return deferred.promise;
};
vm.buildSearchCriteria=function(filters){
var criteria={};
if(filters.searchTerm){
criteria.searchTerm=filters.searchTerm;
}
if(filters.cardId){
criteria.cardId=filters.cardId;
}
if(filters.category){
criteria.category=filters.category;
}
if(filters.dateFrom){
criteria.dateFrom=filters.dateFrom;
}
if(filters.dateTo){
criteria.dateTo=filters.dateTo;
}
if(filters.minAmount){
criteria.minAmount=filters.minAmount;
}
if(filters.maxAmount){
criteria.maxAmount=filters.maxAmount;
}
return criteria;
};
}]);
})();
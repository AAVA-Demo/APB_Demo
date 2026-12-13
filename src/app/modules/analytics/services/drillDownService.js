(function(){
'use strict';
angular.module('analyticsModule').service('drillDownService',['transactionDataFactory','$q',function(transactionDataFactory,$q){
var self=this;
self.drillDown=function(category){
return transactionDataFactory.getTransactionsByCategory(category).then(function(transactions){
return transactions;}).catch(function(error){
return $q.reject(error);});};
}]);
})();
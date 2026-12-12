(function(){
'use strict';
angular.module('creditCardApp').service('TransactionService',['$http','$q',TransactionService]);
function TransactionService($http,$q){
var self=this;
var API_BASE='/api/transactions';
self.getMonthlySpend=function(){
var deferred=$q.defer();
$http.get(API_BASE+'/monthly').then(function(response){
deferred.resolve(response.data.totalSpend||0);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}
})();
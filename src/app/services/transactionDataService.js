(function(){
'use strict';
angular.module('creditCardApp').service('transactionDataService',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){
var self=this;
self.getTransactions=function(startDate,endDate,cardId){
var deferred=$q.defer();
var params={startDate:startDate,endDate:endDate};
if(cardId)params.cardId=cardId;
$http.get(API_CONFIG.baseUrl+'/api/transactions',{params:params,timeout:3000}).then(function(response){
if(response.data){
deferred.resolve(response.data);
}else{
deferred.reject('No transaction data');
}
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);})();
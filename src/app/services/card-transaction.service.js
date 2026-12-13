(function(){
'use strict';
angular.module('creditCardApp').service('CardTransactionService',['$http','API_CONFIG','$q',function($http,API_CONFIG,$q){
this.getCardWiseSpend=function(cardIds){
var deferred=$q.defer();
var promises=cardIds.map(function(cardId){
return $http.get(API_CONFIG.baseUrl+'/transactions/card/'+cardId,{timeout:API_CONFIG.timeout});});
$q.all(promises).then(function(responses){
var cardSpendData=responses.map(function(res){return res.data;});
deferred.resolve(cardSpendData);},function(error){
console.error('Error fetching card-wise spend:',error);
deferred.resolve([]);});
return deferred.promise;};
}]);
})();
(function(){
'use strict';
angular.module('cardManagementModule').factory('TransactionService',['$http','AuthService','$cacheFactory',function($http,AuthService,$cacheFactory){
var apiBase='https://api.example.com';
var cache=$cacheFactory('txnCache');
function getTransactions(cardId){
var cacheKey='txn_'+cardId;
var cached=cache.get(cacheKey);
if(cached){return Promise.resolve(cached);}
return $http.get(apiBase+'/api/cards/'+cardId+'/transactions',{headers:{'Authorization':'Bearer '+AuthService.getToken()}}).then(function(response){
cache.put(cacheKey,response.data,{maxAge:180000});
return response.data;
});}
return{getTransactions:getTransactions};
}]);
})();
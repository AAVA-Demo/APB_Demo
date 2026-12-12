(function(){
'use strict';
angular.module('creditCardApp').service('TransactionDataService',['$http','$cacheFactory','AuthService','$q',function($http,$cacheFactory,AuthService,$q){
var cache=$cacheFactory('transactionCache');
var self=this;
self.getTransactions=function(userId,cardId){
var cacheKey='transactions_'+userId+'_'+(cardId||'all');
var cached=cache.get(cacheKey);
if(cached){
return $q.resolve(cached);
}
var config={headers:{'Authorization':'Bearer '+AuthService.getToken()}};
var url='/api/transactions?userId='+userId;
if(cardId){
url+='&cardId='+cardId;
}
return $http.get(url,config).then(function(response){
cache.put(cacheKey,response.data);
return response.data;
},function(error){
return $q.reject(error);
});
};
}]);
})();
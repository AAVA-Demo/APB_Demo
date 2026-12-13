(function(){
'use strict';
angular.module('creditCardApp').service('transactionDataService',['$http','$q','$cacheFactory','API_BASE_URL','authService',function($http,$q,$cacheFactory,API_BASE_URL,authService){
const self=this;
const cache=$cacheFactory('transactionCache');
self.getTransactions=function(filter){
const token=authService.getToken();
const params={startDate:filter.startDate,endDate:filter.endDate,categories:filter.categories?filter.categories.join(','):undefined,cardId:filter.cardId};
const cacheKey=JSON.stringify(params);
const cached=cache.get(cacheKey);
if(cached){return $q.resolve(cached);}
return $http.get(`${API_BASE_URL}/transactions`,{headers:{Authorization:`Bearer ${token}`},params}).then(res=>{cache.put(cacheKey,res.data);return res.data;}).catch(err=>{console.error('Failed to fetch transactions',err);return $q.reject(err);});
};
}]);
})();
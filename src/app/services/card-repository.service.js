(function(){
'use strict';
angular.module('creditCardApp').service('CardRepositoryService',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
var vm=this;
var cache=$cacheFactory('cardRepoCache');
vm.getCards=function(cardIds){
var cacheKey='cards_'+cardIds.join('_');
var cached=cache.get(cacheKey);
if(cached){return $q.resolve(cached);}
var deferred=$q.defer();
$http.get('/api/cards',{params:{ids:cardIds.join(',')}})
.then(function(response){
cache.put(cacheKey,response.data);
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();
(function(){
'use strict';
angular.module('creditCardApp').factory('CardRepositoryFactory',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
const cache=$cacheFactory('cardRepoCache');
return{getCards:function(){
const deferred=$q.defer();
const cached=cache.get('repoCards');
if(cached){
deferred.resolve(cached);
}else{
$http.get('/api/cards').then(function(response){
cache.put('repoCards',response.data);
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
}
return deferred.promise;
}};
}]);
})();
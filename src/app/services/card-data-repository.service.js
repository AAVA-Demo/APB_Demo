(function(){
'use strict';
angular.module('creditCardApp').service('CardDataRepositoryService',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
var vm=this;
var cache=$cacheFactory('cardCache');
vm.getAllCards=function(){
var cached=cache.get('allCards');
if(cached){return $q.resolve(cached);}
var deferred=$q.defer();
$http.get('/api/cards')
.then(function(response){
cache.put('allCards',response.data);
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();
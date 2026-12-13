(function(){
'use strict';
angular.module('creditCardApp').factory('CardDataFactory',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
const cache=$cacheFactory('cardDataCache');
return{getCards:function(){
const deferred=$q.defer();
const cached=cache.get('cards');
if(cached){
deferred.resolve(cached);
}else{
$http.get('/api/cards').then(function(response){
cache.put('cards',response.data);
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
}
return deferred.promise;
}};
}]);
})();
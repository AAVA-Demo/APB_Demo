(function(){
'use strict';
angular.module('creditCardApp').factory('KPIDataFactory',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
const cache=$cacheFactory('kpiCache');
return{getCardData:function(){
const deferred=$q.defer();
const cached=cache.get('cardData');
if(cached){
deferred.resolve(cached);
}else{
$http.get('/api/cards/summary').then(function(response){
cache.put('cardData',response.data);
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
}
return deferred.promise;
}};
}]);
})();
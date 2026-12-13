(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardFactory',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
const cache=$cacheFactory('ccCache');
return{getAllCards:function(){
const deferred=$q.defer();
const cached=cache.get('allCards');
if(cached){
deferred.resolve(cached);
}else{
$http.get('/api/cards/summary').then(function(response){
cache.put('allCards',response.data);
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
}
return deferred.promise;
}};
}]);
})();
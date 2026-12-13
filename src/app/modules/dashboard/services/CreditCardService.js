(function(){
'use strict';
angular.module('dashboard.module').service('CreditCardService',['$http','$q',function($http,$q){
var service={getCards:getCards};
return service;
function getCards(){
var deferred=$q.defer();
$http.get('/api/cards').then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
}
}]);
})();
(function(){
'use strict';
angular.module('creditCardModule').factory('CardDataFactory',['$http','$q',function($http,$q){
var factory={};
factory.getCards=function(){
var deferred=$q.defer();
$http.get('/api/cards').then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
return factory;
}]);
})();
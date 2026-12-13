(function(){
'use strict';
angular.module('creditCardApp').factory('CardDetailsService',['$http','$q',function($http,$q){
var baseUrl='/api';
function getAllCards(){
var deferred=$q.defer();
$http.get(baseUrl+'/cards').then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
}
return{getAllCards:getAllCards};
}]);
})();
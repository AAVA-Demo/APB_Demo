(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardAPIFactory',['$http','$q',function($http,$q){
var baseUrl='/api/cards';
return{
fetchCardsSummary:function(){
var deferred=$q.defer();
$http.get(baseUrl+'/summary').then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
}
};
}]);
})();
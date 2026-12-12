(function(){
'use strict';
angular.module('creditCardDashboard').service('CreditCardService',['$http','$q',function($http,$q){
var service=this;
var apiEndpoint='/api/creditcards';
service.getCreditCards=function(){
return $http.get(apiEndpoint).then(function(response){
return response.data;
}).catch(function(err){
return $q.reject(err);
});
};
}]);
})();
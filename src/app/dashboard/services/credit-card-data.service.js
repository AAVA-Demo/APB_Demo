(function(){
'use strict';
angular.module('creditCard.dashboard').service('CreditCardDataService',['$http','API_BASE_URL','API_ENDPOINTS',function($http,API_BASE_URL,API_ENDPOINTS){
this.fetchCardData=function(){
return $http.get(API_BASE_URL+API_ENDPOINTS.cards).then(function(res){return res.data;}).catch(function(err){console.error('Error fetching card data:',err);throw err;});
};
}]);
})();
(function(){
'use strict';
angular.module('dashboardModule').service('CreditCardDataService',['$http','API_CONFIG',function($http,API_CONFIG){
const baseUrl=API_CONFIG.baseUrl+API_CONFIG.endpoints.cardsSummary;
this.getCardSummary=function(){
return $http.get(baseUrl).then(function(response){
return response.data;
});
};
}]);
})();
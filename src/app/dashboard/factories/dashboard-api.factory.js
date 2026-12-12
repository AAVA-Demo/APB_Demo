(function(){
'use strict';
angular.module('creditCard.dashboard').factory('DashboardApiFactory',['$resource','API_BASE_URL','API_ENDPOINTS',function($resource,API_BASE_URL,API_ENDPOINTS){
return $resource(API_BASE_URL+API_ENDPOINTS.dashboard,{},{fetchKpis:{method:'GET',cache:true}});
}]);
})();
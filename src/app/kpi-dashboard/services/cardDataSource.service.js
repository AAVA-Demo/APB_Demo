(function(){
'use strict';
angular.module('kpiDashboard').service('CardDataSourceService',['$http','ApiGatewayService',function($http,ApiGatewayService){
this.getCardData=function(){
return ApiGatewayService.get('/cards/summary');
};
}]);
})();
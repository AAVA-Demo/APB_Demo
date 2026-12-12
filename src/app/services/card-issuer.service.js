(function(){
'use strict';
angular.module('creditCardApp').service('CardIssuerService',['ApiGatewayService','$q',function(ApiGatewayService,$q){
this.getIssuerMetadata=function(issuerId){
return ApiGatewayService.get('/issuers/'+issuerId);
};
}]);
})();
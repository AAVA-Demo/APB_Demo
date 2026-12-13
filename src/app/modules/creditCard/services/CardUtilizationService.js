(function(){
'use strict';
angular.module('creditCardModule').service('CardUtilizationService',[function(){
var self=this;
self.calculateUtilization=function(outstanding,limit){
if(!limit||limit===0)return 0;
return((outstanding/limit)*100).toFixed(2);
};
}]);
})();
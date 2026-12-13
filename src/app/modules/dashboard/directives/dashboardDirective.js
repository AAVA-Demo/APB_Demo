(function(){
'use strict';
angular.module('ccDashboardModule').directive('dashboardKpi',[function(){
return{restrict:'E',scope:{label:'@',value:'=',icon:'@'},template:'<div class="col-xs-12 col-sm-6 col-md-3"><div class="panel panel-primary"><div class="panel-heading"><h3 class="panel-title">{{label}}</h3></div><div class="panel-body"><h2>{{value | currency}}</h2></div></div></div>'};
}]);
})();
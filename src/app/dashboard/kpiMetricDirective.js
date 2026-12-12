(function(){
'use strict';
angular.module('creditCardApp.kpiDashboard').directive('kpiMetric',function(){
return{restrict:'E',scope:{label:'@',value:'@',icon:'@'},template:'<div class="col-xs-12 col-sm-6 col-md-3"><div class="panel panel-info"><div class="panel-heading"><span class="glyphicon glyphicon-{{icon}}"></span> {{label}}</div><div class="panel-body text-center"><h3>{{value}}</h3></div></div></div>'};
});
})();
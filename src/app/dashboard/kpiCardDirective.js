(function(){
'use strict';
angular.module('creditCardApp.dashboard').directive('kpiCard',function(){
return{
restrict:'E',
scope:{label:'@',value:'=',icon:'@'},
template:'<div class="panel panel-primary"><div class="panel-heading"><h4><i class="glyphicon {{icon}}"></i> {{label}}</h4></div><div class="panel-body"><h2>{{value | currency:"$":0}}</h2></div></div>'
};
});
})();
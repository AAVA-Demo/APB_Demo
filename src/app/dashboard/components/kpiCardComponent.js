(function(){
'use strict';
angular.module('dashboard.module').component('kpiCard',{bindings:{title:'@',value:'<',icon:'@'},template:'<div class="panel panel-primary"><div class="panel-heading"><h3 class="panel-title"><span class="glyphicon glyphicon-{{$ctrl.icon}}"></span> {{$ctrl.title}}</h3></div><div class="panel-body"><h2>{{$ctrl.value | currency}}</h2></div></div>'});
})();
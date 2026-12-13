(function(){
'use strict';
angular.module('creditCardApp').directive('analyticsChart',[function(){
return{
restrict:'E',
scope:{data:'=',type:'@'},
link:function(scope,element){
var canvas=document.createElement('canvas');
element.append(canvas);
var ctx=canvas.getContext('2d');
scope.$watch('data',function(newData){
if(!newData||!newData.length)return;
var labels=newData.map(function(d){return d.category||d.month;});
var values=newData.map(function(d){return d.totalAmount||d.totalSpend;});
if(scope.chart){scope.chart.destroy();}
scope.chart=new Chart(ctx,{type:scope.type||'bar',data:{labels:labels,datasets:[{label:'Spending ($)',data:values,backgroundColor:'rgba(75,192,192,0.6)',borderColor:'rgba(75,192,192,1)',borderWidth:1}]},options:{responsive:true,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}});
});
scope.$on('$destroy',function(){if(scope.chart){scope.chart.destroy();}});
}
};
}]);
})();
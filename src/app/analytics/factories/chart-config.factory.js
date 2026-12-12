(function(){
'use strict';
angular.module('analyticsModule').factory('ChartConfigFactory',[function(){
return{
getPieConfig:function(labels,data){
return{type:'pie',data:{labels:labels,datasets:[{data:data,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]},options:{responsive:true,maintainAspectRatio:false,legend:{position:'bottom'}}};
},
getLineConfig:function(labels,data){
return{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spend',data:data,borderColor:'#36A2EB',backgroundColor:'rgba(54,162,235,0.2)',fill:true}]},options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true,callback:function(value){return'₹'+value;}}}]}}};
}
};
}]);
})();